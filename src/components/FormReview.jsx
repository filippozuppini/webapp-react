import { useState } from "react";


export default function FormReview( { movieId, onReviewAdded }) {
    
    const [name, setName] = useState("");
    const [vote, setVote] = useState("");
    const [text, setText] = useState("");


    function handleSubmit(e) {
    e.preventDefault();

    fetch(`http://localhost:3000/movies/${movieId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, vote, text }),
    })
        .then(res => res.json())
        .then(nuovaRecensione => {
            onReviewAdded();        
            setName(""); setVote(""); setText("");
        })
        .catch(err => console.log(err));
    }

    

    return (

        <>
            <section className="py-5">
                <div className="container">
                    <div className="card shadow-sm mx-auto" style={{ maxWidth: "640px" }}>
                        <div className="card-body p-4">
                            <h4 className="card-title mb-4">Lascia una recensione</h4>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3 row align-items-center">
                                    <label htmlFor="inputName" className="col-sm-4 col-form-label">Il tuo nome</label>
                                    <div className="col-sm-8">
                                        <input type="text" className="form-control" name="inputName"
                                            id="inputName" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                                    </div>
                                </div>
                                <div className="mb-3 row align-items-center">
                                    <label htmlFor="vote" className="col-sm-4 col-form-label">Voto (1-5)</label>
                                    <div className="col-sm-8">
                                        <input type="number" name="vote" id="vote" min="1" max="5" className="form-control" value={vote} onChange={(e) => setVote(e.target.value)} />
                                    </div>
                                </div>
                                <div className="mb-3 row">
                                    <label htmlFor="text" className="col-sm-4 col-form-label">Recensione</label>
                                    <div className="col-sm-8">
                                        <textarea id="text" name="text" rows="5" className="form-control" value={text} onChange={(e) => setText(e.target.value)}></textarea>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="offset-sm-4 col-sm-8">
                                        <button type="submit" className="btn btn-primary">
                                            Invia recensione
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )

}