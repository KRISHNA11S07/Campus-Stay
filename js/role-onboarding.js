/* First-session role selection. Role promotion happens only through the
   database RPC; preferences merely record that the choice was completed. */
document.addEventListener('cs:auth-ready', async (event) => {
  const { profile, session, user } = event.detail;
  const status = document.getElementById('role-choice-status');
  const buttons = [...document.querySelectorAll('[data-role-choice]')];

  if (profile.ownerStatus || profile.role==='admin' || !profileNeedsRoleSelection(profile)) {
    window.location.replace(getPostAuthDestination(profile));
    return;
  }

  async function choose(role) {
    buttons.forEach((button) => { button.disabled = true; });
    status.textContent = role === 'owner' ? 'Preparing your owner workspace…' : 'Setting up your student experience…';
    try {
      const sb = getSupabase();
      if (!sb) throw new Error('Supabase is not configured.');

      if (role === 'owner') {
        const allowed = ['room', 'pg', 'hostel', 'flat'];
        const requested = new URLSearchParams(location.search).get('type')
          || (() => { try { return sessionStorage.getItem('cs:intended-property-type') || ''; } catch { return ''; } })();
        const typeParam = allowed.includes(requested) ? '?type=' + encodeURIComponent(requested) : '';
        window.location.assign('owner-application.html' + typeParam);
        return;
      }
      const preferences=profile.preferences || {};
      const nextPreferences={...preferences,onboarding:{...preferences.onboarding,role_selected:true,student_complete:false}};
      const updateResult = await sb.from('profiles').update({ preferences: nextPreferences }).eq('id', user.id).select('id').single();
      if (updateResult.error) throw updateResult.error;

      const resolved = { ...profile, preferences: nextPreferences };
      cacheAuthenticatedUser(resolved, user);
      window.location.assign('student-onboarding.html');
    } catch (error) {
      console.warn('[CampusStay] Role selection failed:', error.message || error);
      status.textContent = 'We could not save that choice. Please try again.';
      buttons.forEach((button) => { button.disabled = false; });
    }
  }

  buttons.forEach((button) => button.addEventListener('click', () => choose(button.dataset.roleChoice)));
});
