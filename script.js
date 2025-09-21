// Simple JS: find latest video in playlist via YouTube Data API would require key.
// Instead open playlist in YouTube in a new tab or open first video URL pattern.
document.getElementById('lastVideoBtn').addEventListener('click', function(e){
  // open playlist on youtube - users can select "Latest" or first video
  window.open('https://www.youtube.com/playlist?list=PLbtcZhy947NUG4ukai3ZNcw3Gvz5dd8Th', '_blank');
});
