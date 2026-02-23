module CommentsBroadcast
  extend ActiveSupport::Concern

  included do
    after_create_commit lambda {
      broadcast_prepend_to 'comments_list',
                           target: 'comments_container',
                           partial: 'comments/comment',
                           locals: { comment: self }
    }
    after_update_commit  -> { broadcast_replace_to 'comments_list' }
    after_destroy_commit -> { broadcast_remove_to 'comments_list' }
  end
end
