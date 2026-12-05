User.find_or_create_by!(email: "alex@example.com") { |u| u.name = "Alex" }
User.find_or_create_by!(email: "sam@example.com") { |u| u.name = "Sam" }
