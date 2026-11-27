$(document).ready(function () {
  var $videoFrame = $('#wedding-video-modal iframe');
  var videoUrl = $videoFrame.attr('data-src');

  $('.popup-vimeo').magnificPopup({
    type: 'inline',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,
    fixedContentPos: true,
    callbacks: {
      open: function () {
        var separator = videoUrl.indexOf('?') === -1 ? '?' : '&';
        $videoFrame.attr('src', videoUrl + separator + 'autoplay=1');
      },
      close: function () {
        $videoFrame.attr('src', 'about:blank');
      }
    }
  });
});
