import React, { useMemo, useState } from 'react';
import { Card, Empty } from './styled';
import _ from 'lodash';
import PopConfirm from '../popConfirm/index';
import { CardboardProps, DataItem } from './types';

const Cardboard: React.FC<CardboardProps> = (props) => {
  const {
    showRemove,
    fieldNameShowToRemove,
    onDoubleClickEdit,
    showDownload,
    onDownload,
    showEmpty,
    width,
    group,
    onRemove,
    data: initialData
  } = props;

  const [popConfirmContent, setPopConfirmContent] = useState<string | null>(null);
  const [popConfirmOK, setPopConfirmOK] = useState<() => void>();
  const [popConfirmCancel, setPopConfirmCancel] = useState<() => void>();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const getPopConfirmOkFunction = (id: string, item: DataItem) => {
    return () => {
      if (onRemove) onRemove(id, item);
      setAnchorEl(null);
    };
  };

  const getPopConfirmCancelFunction = () => {
    return () => {
      setAnchorEl(null);
    };
  };

  const data = useMemo(() => {
    if (group) {
      let newData = _.groupBy(initialData, 'groupBy');
      if (newData) {
        let dataGroupArrays: any[] = [];
        Object.getOwnPropertyNames(newData).forEach((f) => {
          dataGroupArrays.push(newData[f]);
        });
        return dataGroupArrays;
      }
    }
    return initialData;
  }, [group, initialData]);

  return (
    <>
      {!data.length && showEmpty && <Empty />}
      {[...data].map((m, i) => (
        <Card
          key={i}
          groups={group ? m : undefined}
          title={m.title}
          titleHoverContent={m.titleHoverContent ? m.titleHoverContent : null}
          subTitle={m.subTitle}
          fields={m.fields}
          id={m.id}
          width={width ? width : 200}
          item={m}
          showDownload={showDownload}
          onDownload={onDownload}
          setPopConfirmContent={setPopConfirmContent}
          setAnchorEl={setAnchorEl}
          setPopConfirmOK={setPopConfirmOK}
          setPopConfirmCancel={setPopConfirmCancel}
          getPopConfirmOkFunction={getPopConfirmOkFunction}
          getPopConfirmCancelFunction={getPopConfirmCancelFunction}
          showRemove={showRemove || (fieldNameShowToRemove && m[fieldNameShowToRemove])}
          onDoubleClickEdit={onDoubleClickEdit}
        />
      ))}
      <PopConfirm
        anchorEl={anchorEl}
        content={popConfirmContent}
        onOk={popConfirmOK}
        onCancel={popConfirmCancel}
        onBlur={() => {
          setAnchorEl(null);
        }}
      />
    </>
  );
};

export default Cardboard;
