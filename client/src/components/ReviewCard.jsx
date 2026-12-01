import Rating from '@mui/material/Rating';
import { Link } from 'react-router-dom';

export default function ReviewCard({ review, onEdit, onDelete, deleting = false }) {
    // Reviewer link
    let reviewAuthor;
    if (review.user_name) {
        reviewAuthor = (
            <Link to={`/profile/${encodeURIComponent(review.user_name)}`}>
                {review.user_name}
            </Link>
        );
    } else {
        reviewAuthor = `User ${review.user_id}`;
    }

    return (
        <li className="review-card">
            <div className="review-card-head">
                <span className="review-author">
                    {reviewAuthor}
                </span>
                <Rating
                    className="rating-stars"
                    value={review.stars}
                    readOnly
                    size="small"
                />
            </div>
            <p className="review-text">
                {review.written_review || 'No written review.'}
            </p>
            <div className="review-card-foot">
                <span className="review-date">
                    {new Date(review.created_at).toLocaleDateString()}
                </span>
                {(onEdit || onDelete) && (
                    <div className="review-actions">
                        {onEdit && (
                            <button type="button" onClick={onEdit}>Edit</button>
                        )}
                        {onDelete && (
                            <button type="button" onClick={onDelete} disabled={deleting}>
                                {deleting ? 'Deleting...' : 'Delete'}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </li>
    );
}