<script lang="ts">
  import '../app.css';

  import { onDestroy } from 'svelte';
  import { onMount } from 'svelte';
  import Chart from 'chart.js/auto';
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Avatar from "$lib/components/ui/avatar/index.js";
  import * as Card from "$lib/components/ui/card/index.js";


  // 先に関数を定義
  const formatDateTime = (): string => {
    const now = new Date();
    return now.toLocaleString('ja-JP', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  // その後に使う
  let currentDateTime: string = formatDateTime();

  const updateDateTime = (): void => {
    currentDateTime = formatDateTime();
  };

  const interval: number = setInterval(updateDateTime, 1000);

  onDestroy(() => {
    clearInterval(interval);
  });

  //ぼたんでばっぐ
    const handleClick = () => {
    alert("ボタンがクリックされました！");
  };
  
  let canvas: HTMLCanvasElement;

  onMount(() => {
    new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['14', '15', '16', '17', '18', '19'],
        datasets: [{
          label: '重量センサー',
          data: [150, 120, 190, 300, 500, 550],
          borderColor: 'rgba(75, 192, 192, 1)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: '重量[g](仮)'
          }
        }
      }
    });
  });

</script>

<div class="container">
  <center>
  <h1>HAKOSOK
  <a href="/setting">
  <button class="image-button" >
  <img src="src/routes/images/setting.png" alt="アイコン"  style="width: 32px; height: 32px;"/>
  </button>
  </a>
  </h1>
  </center>
  <center><h3 class="now">【{currentDateTime}】</h3></center>


<Card.Root>
  <Card.Header>
    <Card.Title>センサー情報</Card.Title>
  </Card.Header>
  <Card.Content>  
  <ul class="list-disc pl-5">
    <li>重量変化</li>
      <ul class="list-disc pl-5"><li>異常なし</li></ul>
    <li>傾き</li>
      <ul class="list-disc pl-5"><li>異常なし</li></ul>
    <li>料金箱の動き</li>
      <ul class="list-disc pl-5"><li>異常なし</li></ul>
    <li>人感センサー</li>
      <ul class="list-disc pl-5"><li>周囲に物体を検知</li></ul>
    <li>人感センサーの反応回数</li>
      <ul class="list-disc pl-5"><li>334回</li></ul>
    </ul>
  </Card.Content>
</Card.Root>

<center>
<canvas bind:this={canvas} width="400" height="300" class="graph"></canvas>
</center>

<div class="bg-red-500 text-white p-4 rounded-lg">
  ✅ Tailwind テスト
</div>

</div>

<style>
  .container {
    position: relative;
    height: 500px;
  }

  .image-button {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border: none;
    background-color: #999999ff;
    color: white;
    font-size: 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
  }

  .image-button:hover {
    background-color: #999999ff;
  }

  .image-button img {
    width: 64px;
    height: 64px;
  }

  .graph {
	position: relative;
	Top: 0px;
  }

    .avatar-wrapper {
    width: 32px !important;
    height: 32px !important;
  }

  .avatar-root {
    width: 100% !important;
    height: 100% !important;
  }

  .avatar-image,
  .avatar-fallback {
    width: 100% !important;
    height: 100% !important;
    border-radius: 9999px !important;
    object-fit: cover;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    background-color: #d1d5db; /* Tailwindの bg-gray-300 相当 */
  }


</style>