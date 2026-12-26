// Each choice contains its label, destination and debrief note.
const steps = {
  alert: {
    source: '00:14   /   SIGN-IN ALERT',
    event: 'A new browser signed in to Jamie’s work account. The location is unfamiliar. Jamie sometimes travels.',
    prompt: 'How do you check who signed in?',
    options: [
      ['Call Jamie using the staff directory','call','A known phone number gives you a way to check outside the affected account.'],
      ['Send a message to the same account','chat','Someone with access to the account could reply as Jamie.']
    ]
  },
  call: {
    source: '00:17   /   PHONE CALL',
    event: 'Jamie says, “I’m home. I didn’t sign in.” Your team can suspend access under its incident plan.',
    prompt: 'What do you do next?',
    options: [
      ['Suspend access, revoke sessions and alert the response team','review','You acted on the denial and addressed sessions that were already open.'],
      ['Only ask Jamie to change the password','open','An existing session may remain active after a password change.']
    ]
  },
  chat: {
    source: '00:17   /   ACCOUNT MESSAGE',
    event: '“That was me.” A minute later, the account starts downloading an entire shared folder.',
    prompt: 'How do you handle the new activity?',
    options: [
      ['Call Jamie on the directory number and escalate the alert','review','Jamie denied the login by phone. Your team suspended access and revoked sessions.'],
      ['Accept the reply and close the alert','open','The reply came through the account under investigation. The download continued.']
    ]
  },
  open: {
    source: '00:23   /   ACTIVITY LOG',
    event: 'The new browser is still active. It has opened 38 documents.',
    prompt: 'What should the response team hear?',
    options: [
      ['Report the active session and request containment now','end','The team needs the account, times and activity to act quickly. Preserve the evidence.'],
      ['Wait for another alert','end','The session is still active. Waiting leaves more documents at risk.']
    ]
  },
  review: {
    source: '00:23   /   RESPONSE TEAM',
    event: 'Access is suspended. The log shows 38 documents opened before the session ended.',
    prompt: 'What belongs in the handoff?',
    options: [
      ['Record the timeline and flag the documents for review','end','The team can check what was accessed and whether any data left the system.'],
      ['State that 38 documents were stolen','end','Opening a file alone does not establish theft. Separate observations from conclusions.']
    ]
  }
}
if(typeof module !== 'undefined') module.exports=steps
