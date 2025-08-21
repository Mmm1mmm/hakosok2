<script lang="ts">
  import { onDestroy } from 'svelte';
  import { onMount } from 'svelte';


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

</style>