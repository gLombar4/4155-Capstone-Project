import { useState } from "react";
import Rating from "@mui/material/Rating";
import fallbackCover from "../assets/ncf.png";
import ReviewForm from "./ReviewForm";

export default function ProfileReviewCard({
  review,
  game,
  cover,
  canEdit = false,
  canDelete = false,
  deleting = false,
  onDelete,
  onSaved,
}) {
  const [editing, setEditing] = useState(false);
  const coverUrl = cover?.url
    ? cover.url.replace(/^\/\//, "https://").replace(/t_thumb/, "t_cover_big")
    : fallbackCover;
  const createdAt = review.created_at ? new Date(review.created_at) : null;
  const reviewDate =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleDateString()
      : null;

  return (
    <li className="review-card profile-review-card">
      <img
        className="review-card-cover"
        src={coverUrl}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackCover;
        }}
        alt={game?.name ? `${game.name} cover` : "Game cover"}
      />
      <div className="profile-review-card-content">
        {editing ? (
          <>
            <div className="review-card-head">
              <span className="review-author">
                {game?.name || `Game ${review.game_id}`}
              </span>
            </div>
            <ReviewForm
              gameId={review.game_id}
              userId={review.user_id}
              existing={review}
              onSaved={onSaved}
              onCancel={() => setEditing(false)}
            />
          </>
        ) : (
          <>
            <div className="review-card-head">
              <span className="review-author">
                {game?.name || `Game ${review.game_id}`}
              </span>
              <Rating
                className="rating-stars"
                value={review.stars}
                readOnly
                size="small"
              />
            </div>
            <p className="review-text">
              {review.written_review || "No written review."}
            </p>
            <div className="review-card-foot">
              {reviewDate && (
                <time className="review-date" dateTime={review.created_at}>
                  {reviewDate}
                </time>
              )}
              {(canEdit || canDelete) && (
                <div className="review-actions">
                  {canEdit && (
                    <button type="button" onClick={() => setEditing(true)}>
                      Edit
                    </button>
                  )}
                  {canDelete && (
                    <button type="button" onClick={onDelete} disabled={deleting}>
                      {deleting ? "Deleting..." : "Delete"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </li>
  );
}