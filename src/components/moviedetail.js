import React, { useEffect, useState } from 'react';
import { fetchMovie, submitReview } from '../actions/movieActions';
import { useDispatch, useSelector } from 'react-redux';
import { Card, ListGroup, ListGroupItem, Image, Form, Button } from 'react-bootstrap';
import { BsStarFill } from 'react-icons/bs';
import { useParams } from 'react-router-dom';

const MovieDetail = () => {
  const dispatch = useDispatch();
  const { movieId } = useParams();
  const selectedMovie = useSelector(state => state.movie.selectedMovie);
  const loading = useSelector(state => state.movie.loading);
  const error = useSelector(state => state.movie.error);

  const [rating, setRating] = useState('');
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    dispatch(fetchMovie(movieId));
  }, [dispatch, movieId]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const username = localStorage.getItem('username');
    dispatch(submitReview({
      movieId,
      username,
      review: reviewText,
      rating: Number(rating)
    }));
    setRating('');
    setReviewText('');
  };

  if (loading) return <div>Loading....</div>;
  if (error) return <div>Error: {error}</div>;
  if (!selectedMovie) return <div>No movie data available.</div>;

  return (
    <Card className="bg-dark text-dark p-4 rounded">
      <Card.Header className="text-light">Movie Detail</Card.Header>
      <Card.Body>
        <Image className="image" src={selectedMovie.imageUrl} thumbnail />
      </Card.Body>
      <ListGroup>
        <ListGroupItem><strong>{selectedMovie.title}</strong> ({selectedMovie.releaseDate})</ListGroupItem>
        <ListGroupItem>
          {selectedMovie.actors && selectedMovie.actors.map((actor, i) => (
            <p key={i}>
              <b>{actor.actorName}</b> as {actor.characterName}
            </p>
          ))}
        </ListGroupItem>
        <ListGroupItem>
          <h4>
            <BsStarFill /> {selectedMovie.avgRating ? selectedMovie.avgRating.toFixed(1) : 'No ratings yet'}
          </h4>
        </ListGroupItem>
      </ListGroup>
      <Card.Body className="bg-white">
        <h5>Reviews</h5>
        {selectedMovie.reviews && selectedMovie.reviews.length > 0 ? (
          selectedMovie.reviews.map((review, i) => (
            <p key={i}>
              <b>{review.username}</b>&nbsp; {review.review} &nbsp; <BsStarFill /> {review.rating}
            </p>
          ))
        ) : (
          <p>No reviews yet. Be the first!</p>
        )}
      </Card.Body>
      <Card.Body className="bg-light">
        <h5>Add a Review</h5>
        <Form onSubmit={handleReviewSubmit}>
          <Form.Group className="mb-2">
            <Form.Label>Rating (0–5)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Review</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              required
            />
          </Form.Group>
          <Button type="submit" variant="primary">Submit Review</Button>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default MovieDetail;
