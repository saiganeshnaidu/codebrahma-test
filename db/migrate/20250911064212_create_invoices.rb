class CreateInvoices < ActiveRecord::Migration[7.2]
  def change
    create_table :invoices do |t|
      t.integer :invoice_number
      t.string :invoice_code

      t.timestamps
    end
  end
end
