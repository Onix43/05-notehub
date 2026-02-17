import { useEffect, useState } from "react";
import { fetchNotes } from "../../services/noteService";
import css from "./App.module.css";
import NoteList from "../NoteList/NoteList";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Pagination from "../Pagination/Pagination";
import Modal from "../Modal/Modal";

function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(true);
  const { data } = useQuery({
    queryKey: ["notes", currentPage],
    queryFn: () => fetchNotes("", currentPage),
    placeholderData: keepPreviousData,
  });

  const onClose = () => {
    setModalIsOpen(false);
  };

  const openModal = () => {
    setModalIsOpen(true);
  };

  const totalPages = data?.totalPages ?? 1;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        {/* Компонент SearchBox */}
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <button className={css.button}>Create note +</button>
      </header>
      {modalIsOpen && <Modal onClose={onClose} />}
      {data?.notes && <NoteList notes={data.notes} />}
    </div>
  );
}

export default App;
