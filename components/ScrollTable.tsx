import { useEffect, useState, useRef } from 'react';
import * as React from 'react';
import { Table, TableProps } from 'antd';

export interface ScrollTableProps extends TableProps<any> {
    bottomHeight?: number;
    minHeight?: number;
    isFillUp?: boolean;
}

const ScrollTable: React.FC<ScrollTableProps> = (props: ScrollTableProps) => {
    const [scrollY, setScrollY] = useState<any>(0);
    const tableRef = useRef<any>(null);
    useEffect(() => {
        const sy = getTableScroll({
            ref: tableRef,
            extraHeight: props.bottomHeight ?? 74
        });
        if (tableRef.current) {
            tableRef.current.getElementsByClassName('ant-table-body')[0].style.overflowY = 'auto';
            if (props.isFillUp) {
                tableRef.current.getElementsByClassName('ant-table-body')[0].style.height = sy;
            } else {
                tableRef.current.getElementsByClassName('ant-table-body')[0].style.height = 'auto';
            }
        }
        setScrollY(sy);
    }, [props]);
    return (
        <div ref={tableRef}>
            {/* 保留Table的其他属性以及scroll.x */}
            <Table {...props} scroll={{ x: props.scroll?.x, y: scrollY }} />
        </div>
    );
};

export default ScrollTable;

interface GetTableScrollProps {
    extraHeight: number;
    minHeight?: number;
    ref: React.RefObject<any>;
}

function getTableScroll(props: GetTableScrollProps) {
    let { extraHeight, minHeight } = props;
    const { ref } = props;
    if (typeof extraHeight == 'undefined') {
        extraHeight = 74; //  默认底部分页高度
    }
    let tHeader = null;
    if (ref && ref.current) {
        tHeader = ref.current.getElementsByClassName('ant-table-thead')[0];
    } else {
        tHeader = document.getElementsByClassName('ant-table-thead')[0];
    }
    //表格内容距离顶部的距离
    let tHeaderBottom = 0;
    if (tHeader) {
        tHeaderBottom = tHeader.getBoundingClientRect().bottom;
    }
    // 窗体高度-表格内容顶部的高度-表格内容底部的高度
    const height = `max(calc(100vh - ${tHeaderBottom + extraHeight}px) , ${minHeight ?? 60}px)`;
    return height;
}
