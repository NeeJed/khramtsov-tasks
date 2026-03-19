// Выполнить рефакторинг.

import { useCallback, useEffect } from "react";

interface IProps extends React.PropsWithChildren {
  isOpen: boolean;
  title: string;
  onModalClose: () => void;
  onSubmit: () => void;
}

const Task10: React.FC<IProps> = (props) => {
  useEffect(() => {
    if (props.isOpen) {
      const originalTitle = document.title;
      document.title = props.title + " - " + originalTitle;
      document.body.classList.add("overflow--hidden");
      return () => {
        document.body.classList.remove("overflow--hidden");
        document.title = originalTitle;
      };
    }
  }, [props.isOpen, props.title]);

  const didModalClosed = useCallback(
    () => props.onModalClose(),
    [props.onModalClose]
  );

  return (
    props.isOpen && (
      <>
        <div className="fade" onClick={didModalClosed}>
          <div className="modal">
            <div className="header">
              <h3 className="title">{props.title}</h3>
              <button onClick={didModalClosed}>Close</button>
            </div>
            <div className="content">{props.children}</div>
            <div className="footer">
              <button onClick={props.onSubmit}>Submit</button>
            </div>
          </div>
        </div>
      </>
    )
  );
};

export default Task10;
