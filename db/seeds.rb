# db/seeds.rb

# Clear existing data in proper order to avoid foreign key errors
Comment.delete_all
Invoice.delete_all
Order.delete_all
User.delete_all
Company.delete_all

puts "Creatingcompanies..."
companies = [
  { name: "Acme Corp", code: "ACM" },
  { name: "Globex Inc", code: "GLX" },
  { name: "Umbrella Co", code: "UMB" },
  { name: "Wayne Enterprises", code: "WAY" }
]

companies.each do |company_attrs|
  Company.create!(company_attrs)
end

puts "Creatinginvoices..."
Company.all.each do |company|
  3.times do |i|
    Invoice.create!(
      invoice_number: 1000 + i,
      invoice_code: "INV#{company.code}#{i+1}",
      company_id: company.id
    )
  end
end

puts "Creatingorders..."
Company.all.each do |company|
  5.times do |i|
    Order.create!(
      order_number: 5000 + i,
      name: "Order #{i+1} for #{company.name}",
      company_id: company.id
    )
  end
end

puts "Creatingcomments..."
# Add some comments to invoices and orders
Invoice.all.each do |invoice|
  2.times do |i|
    Comment.create!(
      commentable: invoice,
      body_string: "Invoice #{invoice.invoice_code} comment #{i+1}"
    )
  end
end

Order.all.each do |order|
  2.times do |i|
    Comment.create!(
      commentable: order,
      body_string: "Order #{order.name} comment #{i+1}"
    )
  end
end

puts "Creatingcomplete!"
