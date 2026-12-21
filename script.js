  const searchParams = new URLSearchParams(window.location.search);
  const id = searchParams.get("id") || "UCX6OQ3DkcsbYNE6H8uQQuVA";

  setInterval(() => {
        fetch(
          `https://api.socialcounts.org/youtube-live-subscriber-count/${id}`
        )
          .then((res) => res.json())
          .then((data) => {
                document.getElementById("image").src = data.userImg;
                document.getElementById("name").textContent = data.username;
                document.getElementById("views").innerHTML = data.estimation.viewCount;
                if (chart.series[0].points.length == 1500) chart.series[0].data[0].remove();
                chart.series[0].addPoint([Date.now(), data.viewcount])
                        });
                }, 2000);

  var textBright = "#bdbdbd"
  var lineColor = "#000000"
  var maxPoints = 20000;
  var chart = new Highcharts.chart({
      chart: {
          renderTo: 'chart',
          type: 'line',
          zoomType: 'x',
          backgroundColor: 'transparent',
          plotBorderColor: 'transparent'
      },
      title: {
          text: ' '
      },
      xAxis: {
          type: 'datetime',
          tickPixelInterval: 500,
          gridLineColor: textBright,
          labels: {
              style: {
                  color: textBright
              }
          },
          lineColor: lineColor,
          minorGridLineColor: '#bdbdbd',
          tickColor: lineColor,
          title: {
              style: {
                  color: textBright
              }
          }
      },
      yAxis: {
          title: {
              text: ''
          },
          gridLineColor: textBright,
          labels: {
              style: {
                  color: textBright
              }
          },
          lineColor: lineColor,
          minorGridLineColor: '#bdbdbd',
          tickColor: lineColor
      },
      credits: {
          enabled: false
      },

      series: [{
          showInLegend: false,
          name: 'Subscribers',
          marker: {
              enabled: false
          },
          color: '#000000',
          lineColor: '#FFFFFF'
      }]
  });
  
      function search() {
    const prompt = window.prompt("Enter channel name, ID, or URL.");
    if (prompt)
      fetch(
        `https://axern.space/api/search?platform=youtube&type=channel&query=${prompt}`
      )
        .then((res) => res.json())
        .then((date) => {
          searchParams.set("id", date[0].id)
          window.location.href = "?" + searchParams.toString()
        });
  }
  
  function footer() {
        window.location.href = "./../"
        }
</script>
