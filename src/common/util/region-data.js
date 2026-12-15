import { regionData } from 'element-china-area-data';
let handler = false;

export function getRegionData() {
    if (!handler) {
        regionData.forEach(item => {
            if (item.value === '810000') {
                const children = item.children;
                item.children = [
                    {
                        children: children,
                        label: '市辖区',
                        value: '811000'
                    }
                ];
            }
            if (item.value === '820000') {
                const children = item.children;
                item.children = [
                    {
                        children: children,
                        label: '市辖区',
                        value: '821000'
                    }
                ];
            }
        });
    }
    return regionData;
}
