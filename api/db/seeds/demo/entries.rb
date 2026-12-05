# Made-up entries for the demo data set: six months of activity ending today.
# Safe to re-run: every entry has a fixed external_id.

rng = Random.new(42)

alex = User.find_by!(email: "alex@example.com")
sam = User.find_by!(email: "sam@example.com")

find_account = lambda do |name, owners|
  match = Account.where(name: name).find do |account|
    account.owner_ids.sort == owners.map(&:id).sort
  end
  match || raise("Demo account not found: #{name}")
end

alex_checking = find_account.("Everyday Checking", [ alex ])
sam_checking = find_account.("Everyday Checking", [ sam ])
joint_checking = find_account.("Joint Checking", [ alex, sam ])
card = find_account.("Rewards Card", [ alex, sam ])
savings = find_account.("Emergency Fund", [ alex, sam ])
brokerage = find_account.("Brokerage", [ alex ])

# Payee name => [ category, raw descriptions as a bank would print them ]
payees = {
  "Corner Grocer" => [ "Groceries", [ "CORNER GROCER #102 SPRINGFIELD", "CORNER GROCER #117" ] ],
  "Green Basket Market" => [ "Groceries", [ "GREEN BASKET MKT 0042" ] ],
  "Luna Cafe" => [ "Dining", [ "SQ *LUNA CAFE", "TST* LUNA CAFE - MAIN ST" ] ],
  "Noodle House" => [ "Dining", [ "NOODLE HOUSE 221" ] ],
  "Fuel Stop" => [ "Transportation", [ "FUEL STOP #88", "FUEL STOP #91" ] ],
  "City Transit" => [ "Transportation", [ "CITY TRANSIT FARE" ] ],
  "Streamly" => [ "Subscriptions", [ "STREAMLY.COM SUBSCRIPTION" ] ],
  "Cloud Notes" => [ "Subscriptions", [ "CLOUDNOTES*MONTHLY" ] ],
  "Northside Power" => [ "Utilities", [ "NORTHSIDE POWER PAYMENT" ] ],
  "Fiberline Internet" => [ "Utilities", [ "FIBERLINE INTERNET" ] ],
  "Example Lending" => [ "Housing", [ "EXAMPLE LENDING MORTGAGE PMT" ] ],
  "Harbor Outfitters" => [ "Shopping", [ "HARBOR OUTFITTERS 0193" ] ],
  "Orbit Cinema" => [ "Entertainment", [ "ORBIT CINEMA 12" ] ],
  "Acme Payroll" => [ "Salary", [ "ACME CORP PAYROLL" ] ],
  "Brightside Payroll" => [ "Salary", [ "BRIGHTSIDE INC DIRECT DEP" ] ],
  "Interest Paid" => [ "Interest", [ "INTEREST PAID" ] ],
  "Index Fund Dividend" => [ "Dividends", [ "DIVIDEND RECEIVED TOTAL MARKET INDEX" ] ],
  "Card Payment" => [ "Transfer", [ "PAYMENT THANK YOU", "REWARDS CARD EPAY" ] ],
  "Account Transfer" => [ "Transfer", [ "TRANSFER TO JOINT CHECKING", "TRANSFER FROM CHECKING" ] ]
}

categories = Category.all.index_by(&:name)

records = payees.to_h do |name, (category_name, descriptions)|
  payee = Payee.find_or_create_by!(name: name)
  descriptions.each { |text| payee.payee_aliases.find_or_create_by!(pattern: text) }
  [ name, { payee: payee, category: categories.fetch(category_name), descriptions: descriptions } ]
end

counter = 0
add = lambda do |account, date, cents, payee_name|
  counter += 1
  next if date > Date.current

  record = records.fetch(payee_name)
  Entry.find_or_create_by!(account: account, external_id: "demo:#{counter}") do |entry|
    entry.category = record[:category]
    entry.payee = record[:payee]
    entry.amount_cents = cents
    entry.occurred_on = date
    entry.description = record[:descriptions].sample(random: rng)
  end
end

first_month = Date.current.beginning_of_month << 5

Entry.transaction do
  6.times do |i|
    month = first_month >> i

    # Paychecks, twice a month
    add.(alex_checking, month + 14, 285_000, "Acme Payroll")
    add.(alex_checking, month.end_of_month, 285_000, "Acme Payroll")
    add.(sam_checking, month + 14, 240_000, "Brightside Payroll")
    add.(sam_checking, month.end_of_month, 240_000, "Brightside Payroll")

    # Each person moves money into the joint account
    [ alex_checking, sam_checking ].each do |checking|
      add.(checking, month + 15, -190_000, "Account Transfer")
      add.(joint_checking, month + 15, 190_000, "Account Transfer")
    end

    # Bills paid from the joint account
    add.(joint_checking, month, -182_500, "Example Lending")
    add.(joint_checking, month + 9, -rng.rand(9_000..16_000), "Northside Power")
    add.(joint_checking, month + 11, -7_500, "Fiberline Internet")

    # Subscriptions and everyday spending on the card
    add.(card, month + 4, -1_599, "Streamly")
    add.(card, month + 6, -800, "Cloud Notes")
    4.times { |week| add.(card, month + 2 + week * 7, -rng.rand(6_000..16_000), "Corner Grocer") }
    2.times { add.(card, month + rng.rand(0..27), -rng.rand(2_500..7_000), "Green Basket Market") }
    5.times { add.(card, month + rng.rand(0..27), -rng.rand(900..4_500), "Luna Cafe") }
    2.times { add.(card, month + rng.rand(0..27), -rng.rand(3_000..8_000), "Noodle House") }
    3.times { add.(card, month + rng.rand(0..27), -rng.rand(3_500..6_500), "Fuel Stop") }
    4.times { add.(card, month + rng.rand(0..27), -275, "City Transit") }
    add.(card, month + rng.rand(0..27), -rng.rand(2_500..18_000), "Harbor Outfitters")
    add.(card, month + rng.rand(0..27), -rng.rand(1_800..4_200), "Orbit Cinema")

    # Paying the card: one transfer, two entries
    payment = rng.rand(95_000..115_000)
    add.(joint_checking, month + 24, -payment, "Card Payment")
    add.(card, month + 24, payment, "Card Payment")

    # Interest monthly, dividends quarterly
    add.(savings, month.end_of_month, rng.rand(2_500..4_000), "Interest Paid")
    add.(brokerage, month + 20, rng.rand(4_000..9_000), "Index Fund Dividend") if (month.month % 3).zero?
  end

  # A refund: a positive amount in a spending category
  add.(card, first_month + 40, 4_599, "Harbor Outfitters")
end

puts "Demo entries: #{Entry.count}, payees: #{Payee.count}, aliases: #{PayeeAlias.count}"
