<script lang="ts">
  import '../app.css';

  import { onDestroy } from 'svelte';
  import { onMount } from 'svelte';
  import Chart from 'chart.js/auto';  
  import * as Dialog from "$lib/components/ui/dialog/index.js";
  import { SvelteToast } from '@zerodevx/svelte-toast';  
  import { toast } from '@zerodevx/svelte-toast';
  import * as Alert from "$lib/components/ui/alert/index.js";
  import { Switch } from "$lib/components/ui/switch/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Avatar from "$lib/components/ui/avatar/index.js";
  import * as Card from "$lib/components/ui/card/index.js";

  let weights =  [1, 2, 3, 4];
  let chart: Chart;
  let senser_kaisu = $state(0);

  
  let canvas: HTMLCanvasElement;

  onMount(() => {
    chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['1', '2', '3', '4'],
        datasets: [{
          label: '重量センサー',
          data: weights,
          borderColor: 'rgba(255, 95, 207, 1)',
          backgroundColor: 'rgba(184, 0, 129, 0.2)',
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

  let switches = $state([false, false, false, false, false]);

  $effect(() => {
    console.log("スイッチ状態:", switches);
  });

  function addWeight() {
    weights.push(Math.random() * 100);  
    chart.data.labels?.push(weights.length.toString()); // ラベルも追加
    chart.data.datasets[0].data = weights;              // データを更新
    chart.update();                                     // グラフを再描画
    console.log(weights)
  }

  function addNumber() {
    senser_kaisu += 1;
    console.log(senser_kaisu)
  }

    function handleClick() {
    console.log("ボタンがクリックされました！");
    // 他の処理もここに書ける
  }

  function popup(){
    alert("Alert Debug")
  }

  
  function showToast() {
    toast.push('参加者は，誰一人来ませんでした');
    console.log("toasted")
  }

</script>

<!--
<button on:click={addWeight}>
  DEBUG:重量追加
</button>

<button on:click={addNumber}>
  DEBUG:人感センサー回数追加
</button>

<button on:click={popup}>
  DEBUG:アラート
</button>

<SvelteToast />

<button on:click={showToast}>
  DEBUG:トースト大爆発
</button>

<Dialog.Root>
  <Dialog.Trigger>ダイアログ</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>まずいですよ？</Dialog.Title>
      <Dialog.Description>
        箱に不審な動きが見られました．
      </Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
-->

<div class="container">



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
      <ul class="list-disc pl-5"><li>{senser_kaisu}</li></ul>
    </ul>
  </Card.Content>
</Card.Root>

<center>
<canvas bind:this={canvas} width="400" height="300" class="graph"></canvas>
</center>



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