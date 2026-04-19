import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies, setMovie } from '../actions/movieActions';
import { Form, Button, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsStarFill } from 'react-icons/bs';

function MovieSearch() {
    const dispatch = useDispatch();
    const searchResults = useSelector(state => state.movie.searchResults);
    const [query, setQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        dispatch(searchMovies({ title: query, actorName: query }));
    };

    return (
        <div className="p-4">
            <h4>Search Movies</h4>
            <Form onSubmit={handleSearch} className="d-flex mb-3">
                <Form.Control
                    type="text"
                    placeholder="Search by title or actor name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="me-2"
                />
                <Button type="submit" variant="primary">Search</Button>
            </Form>
            {searchResults.length > 0 && (
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Year</th>
                            <th>Genre</th>
                            <th>Rating</th>
                        </tr>
                    </thead>
                    <tbody>
                        {searchResults.map((movie) => (
                            <tr key={movie._id}>
                                <td>
                                    <Link
                                        to={`/movie/${movie._id}`}
                                        onClick={() => dispatch(setMovie(movie))}
                                    >
                                        {movie.title}
                                    </Link>
                                </td>
                                <td>{movie.releaseDate}</td>
                                <td>{movie.genre}</td>
                                <td>{movie.avgRating ? <><BsStarFill /> {movie.avgRating.toFixed(1)}</> : 'N/A'}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
            {searchResults.length === 0 && query && (
                <p>No results found.</p>
            )}
        </div>
    );
}

export default MovieSearch;
