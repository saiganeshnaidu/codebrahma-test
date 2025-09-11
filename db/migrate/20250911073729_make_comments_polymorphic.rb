class MakeCommentsPolymorphic < ActiveRecord::Migration[7.2]
  def change
    rename_column :comments, :refer_type, :commentable_type
    rename_column :comments, :refer_id, :commentable_id
    add_index :comments, [:commentable_type, :commentable_id]
  end

end
