class DashboardController < ApplicationController
  skip_before_action :verify_authenticity_token, only: [:create_comment]

  def index
    @company_id = params[:company_id]
    @user_id = params[:user_id]
  end

  def create_comment
    comment = Comment.new(commentable_id: params[:commentable_id], commentable_type: params[:commentable_type], body_string: params[:body_string])

    if comment.save
      render json: comment, status: :created
    else
      render json: { errors: comment.errors.full_messages }, status: :unprocessable_entity
    end
  end
end
