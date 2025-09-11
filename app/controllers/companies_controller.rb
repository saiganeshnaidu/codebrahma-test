class CompaniesController < ApplicationController
  def index
    companies = Company.all.select(:id, :name)
    render json: companies
  end
end
