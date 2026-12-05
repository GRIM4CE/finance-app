alex = User.find_by!(email: "alex@example.com")
sam = User.find_by!(email: "sam@example.com")
joint = [ alex, sam ]

# name, kind, subtype, currency, institution, owners, archived (epoch ms)
rows = [
  [ "Everyday Checking", "checking", nil, "USD", "Example Bank", [ alex ] ],
  [ "Everyday Checking", "checking", nil, "USD", "Example Bank", [ sam ] ],
  [ "Joint Checking", "checking", nil, "USD", "Example Bank", joint ],
  [ "Emergency Fund", "savings", "high_yield", "USD", "Sample Savings Co", joint ],
  [ "Travel Savings", "savings", nil, "EUR", "Banque Exemple", [ sam ] ],
  [ "Rewards Card", "credit_card", nil, "USD", "Example Card Co", joint ],
  [ "Brokerage", "brokerage", nil, "USD", "Sample Invest", [ alex ] ],
  [ "Acme 401k", "retirement", "401k", "USD", "Sample Retirement", [ alex ] ],
  [ "Roth IRA", "retirement", "roth_ira", "USD", "Sample Invest", [ sam ] ],
  [ "HSA", "hsa", nil, "USD", "Sample Health", [ alex ] ],
  [ "Home Mortgage", "mortgage", nil, "USD", "Example Lending", joint ],
  [ "Home", "property", nil, "USD", nil, joint ],
  [ "Old Savings", "savings", nil, "USD", "Example Bank", [ alex ], 1780661106788 ]
]

rows.each do |name, kind, subtype, currency, institution, owners, archived_ms|
  already_there = Account.where(name: name, institution: institution).any? do |account|
    account.owner_ids.sort == owners.map(&:id).sort
  end
  next if already_there

  Account.create!(
    name: name, kind: kind, subtype: subtype, currency: currency,
    institution: institution, owners: owners,
    archived_at: archived_ms && Time.at(archived_ms / 1000.0)
  )
end

puts "Accounts: #{Account.count}, users: #{User.count}"
