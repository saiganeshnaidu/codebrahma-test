class Company < ApplicationRecord
  has_many :users
  has_many :invoices
  has_many :orders
end
