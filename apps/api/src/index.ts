import { defineAbilityFor, projectSchema } from "@rbac/auth"

const ability = defineAbilityFor({ role: "ADMIN", id: "user-id" })

const project = projectSchema.parse({ id: "project-id", ownerid: "user-id" })

console.log(ability.can("get", "Billing"))
console.log(ability.can("create", "Invite"))
console.log(ability.can("delete", "Project"))
console.log(ability.can("create", project))
