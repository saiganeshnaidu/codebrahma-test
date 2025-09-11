class Invoice < ApplicationRecord
  belongs_to :company

  has_many :comments, as: :commentable, dependent: :destroy

end
