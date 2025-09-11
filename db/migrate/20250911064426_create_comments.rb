class CreateComments < ActiveRecord::Migration[7.2]
  def change
    create_table :comments do |t|
      t.string :refer_type
      t.string :body_string

      t.timestamps
    end
  end
end
