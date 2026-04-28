// Types are defined as JSDoc comments for IDE support in plain JavaScript.
// No runtime exports needed — TypeScript interfaces don't exist in JS.

/**
 * @typedef {Object} Institute
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} [image]
 * @property {string} [coordinatorId]
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Department
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} [image]
 * @property {string} instituteId
 * @property {string} [coordinatorId]
 */

/**
 * @typedef {Object} Event
 * @property {string} id
 * @property {string} name
 * @property {string} tagline
 * @property {string} description
 * @property {string} [image]
 * @property {string} departmentId
 * @property {string} [instituteName]
 * @property {string} [departmentName]
 * @property {number} fees
 * @property {string} prize
 * @property {number} minParticipants
 * @property {number} maxParticipants
 * @property {string} location
 * @property {number} maxGroups
 * @property {string} eventDate
 * @property {'upcoming'|'live'|'completed'} status
 * @property {string} [coordinatorId]
 */

/**
 * @typedef {Object} Group
 * @property {string} id
 * @property {string} name
 * @property {string} eventId
 * @property {string} [eventName]
 * @property {boolean} isPaymentDone
 * @property {boolean} isPresent
 * @property {string} [leaderId]
 * @property {number} participantCount
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Participant
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} enrollmentNumber
 * @property {string} instituteName
 * @property {string} city
 * @property {string} groupId
 * @property {boolean} isLeader
 */

/**
 * @typedef {Object} Winner
 * @property {string} id
 * @property {string} eventId
 * @property {string} eventName
 * @property {string} groupId
 * @property {string} groupName
 * @property {1|2|3} position
 * @property {string} prize
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {'admin'|'coordinator'|'user'} role
 * @property {boolean} isActive
 */
