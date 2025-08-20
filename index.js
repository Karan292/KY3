// Auth UI logic: signup + login validation with localStorage (demo only)
(function(){
	function showPanel(which){
		const isSignup = which === 'signup';
		document.getElementById('panel-signup').classList.toggle('hidden', !isSignup);
		document.getElementById('panel-login').classList.toggle('hidden', isSignup);
		document.getElementById('tab-signup').classList.toggle('active', isSignup);
		document.getElementById('tab-login').classList.toggle('active', !isSignup);
		document.getElementById('tab-signup').setAttribute('aria-selected', String(isSignup));
		document.getElementById('tab-login').setAttribute('aria-selected', String(!isSignup));
	}

	function resetSignup(){
		document.getElementById('signup-form').reset();
		['username','email','phone','password','confirm'].forEach(function(k){
			document.getElementById('err-su-' + k).textContent = '';
		});
		document.getElementById('signup-success').classList.add('hidden');
	}

	function prefillFromSignup(){
		var u = document.getElementById('su-username').value.trim();
		var p = document.getElementById('su-password').value;
		if(u && p){
			document.getElementById('li-username').value = u;
			document.getElementById('li-password').value = p;
			showPanel('login');
		}
	}

	function validateEmail(email){
		return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
	}
	function validatePhone10(phone){
		return /^\d{10}$/.test(phone);
	}
	function validatePassword(pw){
		return /[A-Za-z]/.test(pw) && /\d/.test(pw) && pw.length >= 6;
	}

	function onSignupSubmit(e){
		e.preventDefault();
		var username = document.getElementById('su-username').value.trim();
		var email = document.getElementById('su-email').value.trim();
		var phone = document.getElementById('su-phone').value.trim();
		var password = document.getElementById('su-password').value;
		var confirm = document.getElementById('su-confirm').value;

		var valid = true;
		if(username.length < 3){
			document.getElementById('err-su-username').textContent = 'Username should be at least 3 characters.';
			valid = false;
		}else{
			document.getElementById('err-su-username').textContent = '';
		}
		if(!validateEmail(email)){
			document.getElementById('err-su-email').textContent = 'Enter a valid email address.';
			valid = false;
		}else{
			document.getElementById('err-su-email').textContent = '';
		}
		if(!validatePhone10(phone)){
			document.getElementById('err-su-phone').textContent = 'Phone must be exactly 10 digits.';
			valid = false;
		}else{
			document.getElementById('err-su-phone').textContent = '';
		}
		if(!validatePassword(password)){
			document.getElementById('err-su-password').textContent = 'Weak password. Use at least 6 chars with letters and numbers.';
			valid = false;
		}else{
			document.getElementById('err-su-password').textContent = '';
		}
		if(confirm !== password){
			document.getElementById('err-su-confirm').textContent = 'Passwords do not match.';
			valid = false;
		}else{
			document.getElementById('err-su-confirm').textContent = '';
		}

		if(!valid){
			alert('Please fix the highlighted errors before signing up.');
			return;
		}

		var user = { username: username, email: email, phone: phone, password: password };
		localStorage.setItem('demo_user', JSON.stringify(user));

		document.getElementById('signup-success').classList.remove('hidden');
		alert('Signup successful! You can now log in.');
		showPanel('login');
	}

	function onLoginSubmit(e){
		e.preventDefault();
		var username = document.getElementById('li-username').value.trim();
		var password = document.getElementById('li-password').value;

		var valid = true;
		if(!username){
			document.getElementById('err-li-username').textContent = 'Enter your username.';
			valid = false;
		}else{
			document.getElementById('err-li-username').textContent = '';
		}
		if(!password){
			document.getElementById('err-li-password').textContent = 'Enter your password.';
			valid = false;
		}else{
			document.getElementById('err-li-password').textContent = '';
		}
		if(!valid) return;

		var raw = localStorage.getItem('demo_user');
		if(!raw){
			alert('No account found. Please sign up first.');
			showPanel('signup');
			return;
		}
		try{
			var user = JSON.parse(raw);
			if(user.username === username && user.password === password){
				alert('Login successful! Welcome, ' + username + '.');
			} else {
				alert('Invalid username or password.');
			}
		}catch(err){
			alert('Stored account data is corrupted. Please sign up again.');
			localStorage.removeItem('demo_user');
			showPanel('signup');
		}
	}

	// Expose needed functions to inline attributes
	window.showPanel = showPanel;
	window.resetSignup = resetSignup;
	window.prefillFromSignup = prefillFromSignup;

	// Hook up events once DOM is ready
	document.addEventListener('DOMContentLoaded', function(){
		var su = document.getElementById('signup-form');
		var li = document.getElementById('login-form');
		if(su) su.addEventListener('submit', onSignupSubmit);
		if(li) li.addEventListener('submit', onLoginSubmit);
		if(localStorage.getItem('demo_user')){
			showPanel('login');
		}
	});
})();

