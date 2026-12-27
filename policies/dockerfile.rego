package dockerfile

import rego.v1

deny contains msg if {
	some inst in input
	lower(inst.Cmd) == "from"
	image := inst.Value[0]
	image != "scratch"
	not contains(image, "@sha256:")
	msg := sprintf("Dockerfile stage %d: FROM image '%s' must be pinned with an immutable @sha256 digest", [inst.Stage, image])
}

final_stage := max([inst.Stage | some inst in input])

final_stage_users := [lower(inst.Value[0]) |
	some inst in input
	inst.Stage == final_stage
	lower(inst.Cmd) == "user"
]

deny contains msg if {
	count(final_stage_users) == 0
	msg := sprintf("Dockerfile final stage (%d) must declare an explicit non-root USER instruction", [final_stage])
}

deny contains msg if {
	count(final_stage_users) > 0
	final_user := final_stage_users[count(final_stage_users) - 1]
	final_user in {"root", "0", "0:0", "root:root"}
	msg := sprintf("Dockerfile final stage (%d) must not run as root (found USER %s)", [final_stage, final_user])
}

deny contains msg if {
	some inst in input
	lower(inst.Cmd) == "add"
	some src in inst.Value
	regex.match(`^https?://`, src)
	msg := sprintf("Dockerfile stage %d: avoid remote ADD '%s'; fetch with checksum verification instead", [inst.Stage, src])
}
