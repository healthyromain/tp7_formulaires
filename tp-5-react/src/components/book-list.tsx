import { useState } from "react";
import type { Book } from "./types";
//import { BookItem } from "./book-item";

export function BookList() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: 1,
      titre: "Le Petit Prince",
      auteur: "Antoine de Saint-Exupéry",
      date: new Date("1943-04-06"),
    },
    {
      id: 2,
      titre: "1984",
      auteur: "George Orwell",
      date: new Date("1949-06-08"),
    },
    {
      id: 3,
      titre: "Harry Potter à l'école des sorciers",
      auteur: "J.K. Rowling",
      date: new Date("1997-06-26"),
    },
    {
      id: 4,
      titre: "Orgueil et Préjugés",
      auteur: "Jane Austen",
      date: new Date("1813-01-28"),
    },
    {
      id: 5,
      titre: "Le Seigneur des anneaux : La Communauté de l'anneau",
      auteur: "J.R.R. Tolkien",
      date: new Date("1954-07-29"),
    },
  ]);

  function handleDelete(id: number) {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
  }

  return (
    <div>
      <h2>Liste des livres</h2>

      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ffffffff", padding: "5px", textAlign: "center" }}>Titre</th>
            <th style={{ border: "1px solid #ffffffff", padding: "5px", textAlign: "center" }}>Auteur</th>
            <th style={{ border: "1px solid #ffffffff", padding: "5px", textAlign: "center" }}>Date de parution</th>
            <th style={{ border: "1px solid #ffffffff", padding: "5px", textAlign: "center" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td style={{ border: "1px solid #ffffffff", padding: "5px", borderRadius: "15px" }}>{book.titre}</td>
              <td style={{ border: "1px solid #ffffffff", padding: "5px", borderRadius: "15px" }}>{book.auteur}</td>
              <td style={{ border: "1px solid #ffffffff", padding: "5px", borderRadius: "15px" }}>{(book.date.toLocaleDateString())}</td>
              <td style={{ border: "1px solid #ffffffff", padding: "5px", borderRadius: "15px" }}>
                <button style={{background: "black", borderRadius: "15px"}} onClick={() => handleDelete(book.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td colSpan={4} style={{ padding: "15px", textAlign: "center" }}>
                Aucun livren à afficher
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
