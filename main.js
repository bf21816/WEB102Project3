$(document).ready(function () {
    // Download the contents of data.json
    $.getJSON("data.json", function(data) {
        
        // Iterate through the top spots
        data.forEach(function(spot) {
            
            // Create the Google Maps URL using the longitude and latitude
            // Format: https://www.google.com/maps?q=lat,long
            var lat = spot.location[0];
            var lon = spot.location[1];
            var mapUrl = "https://www.google.com/maps?q=" + lat + "," + lon;

            // Create a table row (<tr>) for each spot
            var row = $("<tr></tr>");

            // Add cells (<td>) for Name, Description, and the Link
            row.append($("<td></td>").text(spot.name));
            row.append($("<td></td>").text(spot.description));
            
            // Create the link button/anchor
            var link = $("<a></a>")
                .attr("href", mapUrl)
                .attr("target", "_blank") // Opens in a new tab
                .addClass("button") // Bootstrap styling (optional)
                .text("Open in Google Maps");

            row.append($("<td></td>").append(link));

            // Append the row to your table body (make sure your HTML has <tbody id="top-spots">)
            $("#top-spots").append(row);
        });
    });
});

//test using command: node_modules\.bin\playwright test test/main.spec.js
