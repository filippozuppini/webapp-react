import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Movies() {

    const [movies, setMovies] = useState([]);

    const url = 'http://localhost:3000/movies';

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(data => setMovies(data))
            .catch( err => console.log(err))
    }, [])

    return (
        <>

            

            <div className="container-fluid px-0">
                <div className="p-5 mb-4 bg-light rounded-3 w-100">
                    <div className="container-fluid py-5">
                        <h1 className="display-5 fw-bold">Raccolta di film</h1>
                        <p className="col-md-8 fs-4">
                            Guarda i film e lascia la tua recensione. Puoi anche aggiungere i tuoi film preferiti alla raccolta.
                        </p>
                    </div>
                </div>
            </div>

            <div className="row">

                {movies.map( (movie) => 
                
                <div className="col-4" key={movie.id}>
                    <div className="card">
                        <div className="card-body">
                            <h3 className="card-title">{movie.title}</h3>
                            <p className="card-text">{movie.genere}</p>
                            <p className="card-text">{movie.abstract}</p>
                            <Link to={`/movies/${movie.id}`} className="btn btn-primary">Dettagli</Link>
                        </div>
                    </div>
                </div>

                )}


                
            </div>
            
        </>
    )
}