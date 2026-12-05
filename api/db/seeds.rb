# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

set = ENV["SEED_SET"] || (Rails.root.join("db/seeds/private/users.rb").exist? ? "private" : "demo")
puts "Seeding #{set} data"

%w[users accounts categories entries balances].each do |name|
  load Rails.root.join("db/seeds/#{set}/#{name}.rb")
end

puts "Accounts: #{Account.count}, users: #{User.count}, categories: #{Category.count}"
