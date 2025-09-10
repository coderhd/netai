import React, { useState } from 'react';
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io';
import { FaRegFolder, FaRegFolderOpen, FaRegFile } from 'react-icons/fa';

const RenderItem = ({
  item,
  focusFolder,
  currentFolder,
  addItem,
  appendItem,
}) => {
  const { name, id, type, children } = item;

  if (type === 'folder') {
    return (
      <Folder
        name={name}
        id={id}
        children={children}
        focusFolder={focusFolder}
        currentFolder={currentFolder}
        addItem={addItem}
        appendItem={appendItem}
      />
    );
  }
  if (type === 'file') {
    return <File name={name} />;
  }
};

export const File = ({ name }) => {
  return (
    <div className='fileContainer'>
      <FaRegFile />
      <span>{name}</span>
    </div>
  );
};

export const Folder = ({
  name,
  id,
  children,
  focusFolder,
  currentFolder,
  addItem,
  appendItem,
}) => {
  const [isToggled, setIsToggled] = useState(false);
  const [itemName, setItemName] = useState('');

  const toggleFolder = () => {
    setIsToggled((state) => !state);
  };

  const addItemToData = (e) => {
    if (e.keyCode == '13') {
      appendItem(itemName);
    }
  };
  if (children?.length > 0) {
    return (
      <div className='folderContainer'>
        {isToggled ? (
          <>
            <div
              style={
                currentFolder === id
                  ? {
                      backgroundColor: 'grey',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }
                  : {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }
              }
              onClick={() => focusFolder(id)}
            >
              <IoIosArrowDown onClick={toggleFolder} />
              <FaRegFolderOpen />
              <span>{name}</span>
            </div>
            {children.map((item) => {
              if (item.type === 'file')
                return <File key={item.id} name={item.name} />;
              return (
                <Folder
                  key={item.id}
                  name={item.name}
                  id={item.id}
                  children={item.children}
                  focusFolder={focusFolder}
                  currentFolder={currentFolder}
                  addItem={addItem}
                  appendItem={appendItem}
                />
              );
            })}
          </>
        ) : (
          <div
            style={
              currentFolder === id
                ? {
                    backgroundColor: 'grey',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }
                : {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }
            }
            onClick={() => focusFolder(id)}
          >
            <IoIosArrowForward onClick={toggleFolder} />
            <FaRegFolder />
            <span>{name}</span>
          </div>
        )}
        {addItem && addItem.parent === id && (
          <input
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            onKeyDown={(e) => addItemToData(e)}
          />
        )}
      </div>
    );
  }
  return (
    <div
      style={
        currentFolder === id
          ? {
              backgroundColor: 'grey',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }
          : {
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }
      }
      onClick={() => focusFolder(id)}
    >
      <IoIosArrowForward />
      <FaRegFolder />
      <span>{name}</span>
    </div>
  );
};

export default RenderItem;
