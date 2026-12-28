# Shows the profile in the prompt, only in this window.
# Red is production, green is each other one.
setopt prompt_subst
profile_color() {
  [[ $AWS_PROFILE == production* ]] && echo red || echo green
}
PROMPT='%F{$(profile_color)}${AWS_PROFILE:-no profile}%f '$PROMPT
