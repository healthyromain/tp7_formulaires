import type { Book } from "./types";

type BookItemProps = {
  book: Book;
  onDelete: (id: number) => void;
};

export function BookItem({ book, onDelete }: BookItemProps) {
  return (
    <div>
      <h3>{book.titre}</h3>
      <p>Auteur : {book.auteur}</p>
      <p>Date de parution : {book.date.toLocaleDateString()}</p>
      <button onClick={() => onDelete(book.id)}>Supprimer</button>
    </div>
  );
}
