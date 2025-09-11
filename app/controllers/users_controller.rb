class UsersController < ApplicationController
  skip_before_action :verify_authenticity_token
  protect_from_forgery with: :null_session  # disable CSRF for API


  def create
    user = User.new(name: params[:name], email: params[:email], company_id: params[:company_id].to_i)
    if user.save
      render json: { message: "User created!!!", company_id: user.company_id, user: user }, status: :created

    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def company_data
    company_id = params[:company_id]
    return render json: {errors: ['User is not authorized to this content.']}, status: :unprocessable_entity unless User.where(id: params[:user_id].to_s).first&.company_id.to_s == params[:company_id]

    # Added eager loading to prevent N+1 queries and latency
    invoices = Invoice.where(company_id: company_id.to_i).includes(:comments)
    orders   = Order.where(company_id: company_id.to_i).includes(:comments)

    render json: {
      invoices: invoices.as_json(include: { comments: { only: [:id, :body_string, :created_at] } }),
      orders:   orders.as_json(include: { comments: { only: [:id, :body_string, :created_at] } })
    }
  end

end
