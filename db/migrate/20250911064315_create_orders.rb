class CreateOrders < ActiveRecord::Migration[7.2]
  def change
    create_table :orders do |t|
      t.integer :order_number
      t.string :name

      t.timestamps
    end
  end
end
