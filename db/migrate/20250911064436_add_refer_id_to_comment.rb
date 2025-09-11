class AddReferIdToComment < ActiveRecord::Migration[7.2]
  def change
    add_column :comments, :refer_id, :integer
  end
end
