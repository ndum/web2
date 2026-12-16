// Accepts only paths inside the app as the target after signing in, like LoginView
function target(redirect) {
  return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/'
}

console.log(target('/team/returns'))
console.log(target('/items/6?from=mail'))
console.log(target('//example.org/login'))
console.log(target('https://example.org'))
console.log(target(['/team', '/favorites']))
console.log(target(undefined))
