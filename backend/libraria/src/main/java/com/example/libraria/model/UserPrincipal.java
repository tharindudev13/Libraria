package com.example.libraria.model;

import java.util.Collections;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

public class UserPrincipal implements UserDetails{

    private User user;

    public UserPrincipal(User user){
        this.user = user;
    }


	@Override
	public String getUsername() {
		return user.getEmail();
	}

	@Override
	public String getPassword() {
		return user.getPassword();
	}

	@Override
	public java.util.Collection<? extends org.springframework.security.core.GrantedAuthority> getAuthorities() {
		String role = user.getRole();
		// Ensure role has ROLE_ prefix for Spring Security
		if (role != null && !role.startsWith("ROLE_")) {
			role = "ROLE_" + role;
		}
		return Collections.singleton(new SimpleGrantedAuthority(role));
	}

	@Override
	public boolean isAccountNonExpired() {
		return true;
	}

	@Override
	public boolean isAccountNonLocked() {
		return true;
	}

	@Override
	public boolean isCredentialsNonExpired() {
		return true;
	}

	@Override
	public boolean isEnabled() {
		return true;
	}
}
