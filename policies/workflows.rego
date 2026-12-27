package workflows

import rego.v1

on_triggers contains trigger if {
	some key in {"on", "true"}
	on_val := input[key]
	is_string(on_val)
	trigger := on_val
}

on_triggers contains trigger if {
	some key in {"on", "true"}
	on_val := input[key]
	is_array(on_val)
	some trigger in on_val
}

on_triggers contains trigger if {
	some key in {"on", "true"}
	on_val := input[key]
	is_object(on_val)
	some trigger, _ in on_val
}

deny contains msg if {
	not input.permissions
	msg := sprintf("Workflow '%s' must declare explicit top-level permissions", [object.get(input, "name", "unnamed")])
}

deny contains msg if {
	some job_name, job in input.jobs
	some step in object.get(job, "steps", [])
	uses := step.uses
	not startswith(uses, "./")
	not startswith(uses, "docker://")
	not regex.match(`@[0-9a-f]{40}$`, uses)
	msg := sprintf("Job '%s': action '%s' must be pinned to a full 40-character commit SHA", [job_name, uses])
}

deny contains msg if {
	"pull_request_target" in on_triggers
	msg := sprintf("Workflow '%s' must not trigger on pull_request_target", [object.get(input, "name", "unnamed")])
}
