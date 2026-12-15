import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import spritesmith from 'spritesmith';
import templates from 'spritesheet-templates';

export default function projectAssets(root) {
    const icons = path.join(root, 'assets/images/icons');
    let outDir;
    let pending = Promise.resolve();

    async function generateSprites() {
        const files = (await readdir(icons)).filter(name => name.endsWith('.png')).sort();
        const result = await new Promise((resolve, reject) => spritesmith.run({
            src: files.map(name => path.join(icons, name)), padding: 8
        }, (error, result) => error ? reject(error) : resolve(result)));
        templates.addMustacheTemplate('project-scss', await readFile(path.join(root, 'scss.template.mustache'), 'utf8'));
        const css = templates({
            sprites: Object.entries(result.coordinates).map(([file, coordinates]) => ({
                name: path.basename(file, '.png'), ...coordinates
            })),
            spritesheet: { ...result.properties, image: 'sprite.png' }
        }, { format: 'project-scss' });
        await mkdir(path.join(root, 'assets/images/sprites'), { recursive: true });
        // Avoid triggering another rebuild when generated content has not changed.
        for (const [file, content] of [
            ['assets/images/sprites/sprite.png', result.image],
            ['src/common/style/sprites.scss', Buffer.from(css)]
        ]) {
            const destination = path.join(root, file);
            const previous = await readFile(destination).catch(() => null);
            if (!previous?.equals(content)) await writeFile(destination, content);
        }
    }

    return {
        name: 'project-assets',
        configResolved(config) { outDir = path.resolve(root, config.build.outDir); },
        async buildStart() {
            await generateSprites();
            this.addWatchFile(path.join(root, 'assets'));
            this.addWatchFile(path.join(root, 'web'));
            this.addWatchFile(path.join(root, 'favicon.ico'));
            this.addWatchFile(path.join(root, 'scss.template.mustache'));
        },
        configureServer(server) {
            server.watcher.add([icons, path.join(root, 'scss.template.mustache')]);
            const regenerate = file => {
                const changed = path.resolve(file);
                if (changed.startsWith(icons + path.sep) || changed === path.join(root, 'scss.template.mustache')) {
                    pending = pending.then(generateSprites).catch(error => server.config.logger.error(error.stack));
                }
            };
            server.watcher.on('add', regenerate).on('change', regenerate).on('unlink', regenerate);
        },
        async writeBundle() {
            for (const name of ['assets', 'web', 'favicon.ico']) {
                await cp(path.join(root, name), path.join(outDir, name), {
                    recursive: true,
                    filter: source => !path.basename(source).startsWith('.')
                });
            }
        }
    };
}
