import React, { useState } from 'react';
import RenderItem, { File } from './RenderItem';
import { FiFilePlus, FiFolderPlus } from 'react-icons/fi';

const FileExplorer = ({ data }) => {
  const { name, type } = data;
  const [currentFolder, setCurrentFolder] = useState('');
  const [addItem, setAddItem] = useState();

  const focusFolder = (id) => {
    setCurrentFolder(id);
  };

  const appendItem = (itemName) => {
    // const dt = data?.children?.flat();
    // const item =
    //   addItem?.type === 'file'
    //     ? { name: itemName, type: addItem?.type, id: dt.length, content: '' }
    //     : {
    //         name: itemName,
    //         type: addItem?.type,
    //         id: dt.length,
    //         children: [],
    //       };
    // Handle Append Item to respective Folder
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '20vw',
        height: '100vh',
        padding: '12px',
        backgroundColor: 'lightgrey',
        position: 'absolute',
        left: 0,
        top: 0,
        overflowY: 'auto',
      }}
    >
      {type === 'file' ? (
        <File name={name} />
      ) : (
        <RenderItem
          item={data}
          addItem={addItem}
          focusFolder={focusFolder}
          currentFolder={currentFolder}
          appendItem={appendItem}
        />
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          position: 'absolute',
          left: '18vw',
          top: '24px',
        }}
      >
        <FiFilePlus
          style={{ cursor: 'pointer' }}
          onClick={() =>
            setAddItem({ type: 'file', name: '', parent: currentFolder })
          }
        />
        <FiFolderPlus
          style={{ cursor: 'pointer' }}
          onClick={() =>
            setAddItem({ type: 'folder', name: '', parent: currentFolder })
          }
        />
      </div>
    </div>
  );
};

export default FileExplorer;
