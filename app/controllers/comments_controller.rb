class CommentsController < ApplicationController
  before_action :set_comment, only: %i[destroy]

  def index
    fetch_comments
  end

  def create
    @comment = Comment.new(comment_params)

    respond_to do |format|
      if @comment.save
        fetch_comments
        format.turbo_stream
      else
        format.turbo_stream do
          render turbo_stream: turbo_stream.replace(
            'comment_form_wrapper',
            partial: 'form',
            locals: { comment: @comment }
          ), status: :unprocessable_content
        end
      end
    end
  end

  def destroy
    @comment.destroy
    fetch_comments

    respond_to do |format|
      format.turbo_stream
    end
  end

  private

  def fetch_comments
    @comments = if params[:query].present?
                  Comments::TextQuery.new(query: params[:query]).all
                else
                  Comment.order(created_at: :desc)
                end
  end

  def set_comment
    @comment = Comment.find(params.expect(:id))
  end

  def comment_params
    params.expect(comment: %i[author content])
  end
end
