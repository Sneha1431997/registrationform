$(document).ready(function () {
  $("#registrationForm").submit(function (event) {
    event.preventDefault();

    $.ajax({
      url: "submit.php",
      method: "POST",
      data: $(this).serialize(),
      success: function (response) {
        $("#result").html(response).fadeIn();
        $("#registrationForm")[0].reset();
      },
      error: function () {
        $("#result").html("<p style='color:red;'>Error submitting form!</p>").fadeIn();
      }
    });
  });
});
