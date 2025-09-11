class AddCompanyToInvoice < ActiveRecord::Migration[7.2]
  def change
    add_reference :invoices, :company, null: false, foreign_key: true
  end
end
