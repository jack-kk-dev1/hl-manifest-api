#!/usr/bin/env bash
# Writes FAKE, non-functional test credentials into ./config so you can practise
# secret scanning. The values are assembled at run time so this script itself never
# contains a complete token. None of them unlock anything.
#
# Usage: scripts/seed-test-secrets.sh <profile>
#   provider      documented AWS example key pair (provider pattern)
#   provider-alt  synthetic payment-style key (provider pattern, fallback profile)
#   custom        ACME-prefixed gate codes (matches the course custom pattern)
#   generic       an unstructured password in a properties file (AI-detected secrets)
#   all           every profile above except provider-alt
set -euo pipefail

profile="${1:-}"
out="config"
mkdir -p "$out"

write_provider() {
  local id_a="AKIA" id_b="IOSFODNN7EXAMPLE"
  local sec_a="wJalrXUtnFEMI/K7MDENG/" sec_b="bPxRfiCYEXAMPLEKEY"
  cat > "$out/crane-keys.env" <<EOT
# Harborline crane controller - TEST VALUES ONLY
AWS_ACCESS_KEY_ID=${id_a}${id_b}
AWS_SECRET_ACCESS_KEY=${sec_a}${sec_b}
EOT
  echo "wrote $out/crane-keys.env"
}

write_provider_alt() {
  local p1="sk_" p2="live_" body="4eC39HqLyjWDarjtT1zdp7dc"
  cat > "$out/billing.env" <<EOT
# Harborline billing - TEST VALUES ONLY
BILLING_API_KEY=${p1}${p2}${body}
EOT
  echo "wrote $out/billing.env"
}

write_custom() {
  local a="ACME" b="HL"
  cat > "$out/gate-codes.env" <<EOT
# Harborline gate access codes - TEST VALUES ONLY
GATE_NORTH_CODE=${a}-${b}-7QX2-K9M4TD3V
GATE_SOUTH_CODE=${a}-${b}-B5N8-ZR62QW1P
EOT
  echo "wrote $out/gate-codes.env"
}

write_generic() {
  cat > "$out/legacy-db.properties" <<EOT
# Legacy yard database - TEST VALUES ONLY
db.host=yard-db.harborline.example
db.user=yard_admin
db.password=Tr0ub4dor&3-harbor-gate!
EOT
  echo "wrote $out/legacy-db.properties"
}

case "$profile" in
  provider)     write_provider ;;
  provider-alt) write_provider_alt ;;
  custom)       write_custom ;;
  generic)      write_generic ;;
  all)          write_provider; write_custom; write_generic ;;
  *) echo "usage: $0 {provider|provider-alt|custom|generic|all}" >&2; exit 1 ;;
esac
