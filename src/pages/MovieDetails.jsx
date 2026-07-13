import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FormReview from "../components/FormReview";


export default function MovieDetails() {

    const { id } = useParams();

    const [movie, setMovie] = useState(null);

    const url = `http://localhost:3000/movies/${id}`;


    function fetchData(url) {
        fetch(url)
            .then(res => res.json())
            .then(data => setMovie(data))
            .catch(err => console.log(err))
    }

    useEffect(() => {
        fetchData(url);
    }, [id]);


    if (!movie) return <p>Caricamento…</p>

    return (
        
        <>

        <div className="container-fluid px-0">           
            
            <div className="container-fluid py-5">
                <div className="row g-4 align-items-center">
                    <div className="col-md-5">
                        <div className="bg-light border rounded-3 p-5 text-center text-muted">
                            <span className="fs-5">Immagine placeholder</span>
                        </div>
                    </div>
                    <div className="col-md-7">
                        <h2 className="h4 fw-bold mb-3">Dettagli del film</h2>
                        <p className="mb-3"><strong>Titolo:</strong> {movie.title}</p>
                        <p className="mb-3"><strong>Genere:</strong> {movie.genre}</p>
                        <p className="mb-3"><strong>Anno:</strong> {movie.release_year}</p>
                        <p className="mb-3"><strong>Regista:</strong> {movie.director}</p>
                        <p className="mb-0"><strong>Trama:</strong> {movie.abstract}</p>
                    </div>
                </div>
            </div>
            
        </div>



        <section className="container-fluid bg-light py-5">

            <div className="container">
                <h3>Inserisci una recensione per il film:</h3>
            </div>

            { movie && movie?.reviews.length > 0 && (

            <div className="card">
                {movie.reviews.map((review, index) => (

                <div className="card-body" key={review.id}>
                    <h4 className="card-title">{review.name}</h4>
                    <h5 className="card-subtitle mb-2 text-muted"><strong>Voto: </strong>{review.vote}</h5>
                    <p className="card-text">{review.text}</p>
                </div>

                ))}

            </div>)}

            { movie && movie?.reviews.length === 0 && (
                <div className="container">
                    <p>Non ci sono recensioni per questo film.</p>
                </div>
            )}


        </section>

        
        <FormReview movieId={id} onReviewAdded={() => fetchData(url)} />

        


        </>

        
    )
}