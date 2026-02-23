class Comment < ApplicationRecord
  include CommentsBroadcast

  validates :author, presence: true, length: { minimum: 15 }
  validates :content, presence: true, length: { maximum: 250 }
end
