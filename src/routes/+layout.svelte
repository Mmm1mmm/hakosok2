<script lang="ts">
  import { SvelteToast } from '@zerodevx/svelte-toast';
  import { onDestroy } from 'svelte';
  import { Input } from "$lib/components/ui/input/index.js";
  import * as Avatar from "$lib/components/ui/avatar/index.js";
  import * as Sheet from "$lib/components/ui/sheet/index.js";
  import "../app.css";

  const formatDateTime = (): string => {
    const now = new Date();
    return now.toLocaleString('ja-JA', {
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

  let currentDateTime: string = formatDateTime();

  const updateDateTime = (): void => {
    currentDateTime = formatDateTime();
  };

  const interval: number = setInterval(updateDateTime, 1000);

  onDestroy(() => {
    clearInterval(interval);
  });
  

  let account_name = "Guest"
  let mail_adress = "sample@sample.com"

</script>

<header class="bg-pink-900 text-white p-4">
  <div class="flex items-center space-x-4 mb-2">
    <Sheet.Root>
      <Sheet.Trigger>
        <Avatar.Root>
          <Avatar.Image
            src=""
            alt="@shadcn"
            class="w-10 h-10 rounded-full"
          />
          <Avatar.Fallback>CN</Avatar.Fallback>
        </Avatar.Root>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Header>
          <h1>アカウント情報</h1>
        </Sheet.Header>
        <Input type="email" placeholder="メールアドレス" class="max-w-xs" />
        <Input type="name" placeholder="アカウント名" class="max-w-xs" />
      </Sheet.Content>
    </Sheet.Root>

    <!-- アバターの横に名前を表示 -->
    <h1 class="text-lg font-semibold">{account_name} : {mail_adress}</h1>
  </div>

  <div class="title"><h1 class="font-bold">HAKOSOK</h1></div>
  <h3 class="now">【{currentDateTime}】</h3>
  <nav class="mt-2">
  <div class="lerger_txt">
    <a href="/" class="mr-4 hover:underline">ホーム</a>
    <a href="/setting" class="hover:underline">設定</a>
  </div>
  </nav>
</header>


<slot />

<style>

  .lerger_txt {
    font-size: 24px;
  }

  .title {
    font-size: 32px;
  }

  .now{
    font-size: 24px;
  }

</style>