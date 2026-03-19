import { useState } from "react";
import Modal from "react-modal";

// Это пример обычного использования модалки, править тут не надо
export const ModalUsual = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(true)}>Open modal usual</button>
      <Modal isOpen={show} onRequestClose={() => setShow(false)}>
        Modal content here
      </Modal>
    </>
  );
};

interface modalWithRenderProps {
  content?: string;
  children: ({ onOpen }: { onOpen: () => void }) => React.ReactNode;
}

// Тут нужно реализовать компонент
export const ModalWithRender = (props: modalWithRenderProps) => {
  const { content, children } = props;
  const [show, setShow] = useState(false);

  const renderProps: { onOpen: () => void } = {
    onOpen: () => setShow(!show),
  };
  return (
    <>
      {children(renderProps)}
      <Modal isOpen={show} onRequestClose={() => setShow(false)}>
        <p style={{ color: "black" }}>{content}</p>
      </Modal>
    </>
  );
};

export const Task6 = () => {
  return (
    <div className="App">
      <ModalUsual />

      {/* Должна отрисоваться кнопка, которая откроет модалку с переденным контентом */}
      <ModalWithRender content="To book a hostel call 88007009988">
        {({ onOpen }) => {
          return <button onClick={onOpen}>Click button to open modal</button>;
        }}
      </ModalWithRender>

      {/* Должна отрисоваться ссылка, которая откроет модалку с переденным контентом */}
      <ModalWithRender content="Information about frontend technology">
        {({ onOpen }) => {
          return <a onClick={onOpen}>Click anchor to open modal</a>;
        }}
      </ModalWithRender>
    </div>
  );
};
