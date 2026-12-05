categories = {
  "spending" => [
    "Dining", "Entertainment", "Groceries", "Housing", "Medical", "Other",
    "Shopping", "Subscriptions", "Transportation", "Travel", "Utilities"
  ],
  "income" => [ "Dividends", "Interest", "Salary" ],
  "transfer" => [ "Transfer" ]
}

categories.each do |kind, names|
  names.each do |name|
    Category.find_or_create_by!(name: name) { |category| category.kind = kind }
  end
end
