<script lang="ts">
	import { onDestroy } from 'svelte';

	const sensas = ['人感センサー', '加速度センサー', '重量センサー', 'スピーカー', '一定時間停止'];

	let isToggleOn: boolean[] = sensas.map(() => true);

	function toggle(index: number) {
		isToggleOn[index] = !isToggleOn[index];
	}
	let onsei = null; // 選択された値が入る
	const numbers = [1, 2, 3, 4];
</script>

<div class="container">
	<h3 class="midasi">・センサー制御:ON/OFF切り替え</h3>
	<center class="sensa">
		<h3>
			{#each sensas as sensa, i}
				{sensa}

				<button
					aria-label="onoff"
					id="toggleButton"
					class="toggleButton"
					class:is-on={isToggleOn[i]}
					on:click={() => toggle(i)}
				>
				</button>
			{/each}
		</h3>
	</center>
	<!--
	<h3 class="midasi">・音声の設定</h3>
	<h3 class="onsei">
		{#each numbers as number}
			<label>
				<input type="radio" name="onsei" value={number} bind:group={onsei} />
				Sound {number}<br />
			</label>
		{/each}
	</h3>
	<button class="tuuti">&nbsp;&nbsp;&nbsp;通知の設定<span class="space">＞</span></button>
	<h3 class="battery">
		・バッテリー状態<br />
		現在予備のバッテリーを使用中．<br />
		本体のバッテリーを交換してください．
	</h3>
	-->
</div>

<style>
	.container {
		position: relative;
		height: 500px;
	}
	.midasi {
		position: relative;
		background-color: #eeeeeeff;
		line-height: 1.5;
		font-size: 1.5em;
	}
	.sensa {
		position: relative;
		background-color: #eeeeeeff;
		line-height: 1.5;
		font-size: 1.3em;
		margin-bottom: 10px;
	}
	.tuuti {
		position: relative;
		background-color: #eeeeeeff;
		line-height: 1.5;
		font-size: 1.5em;
		margin-bottom: 10px;
	}

	.onsei {
		position: relative;
		background-color: #eeeeeeff;
		line-height: 1.5;
		font-size: 1.5em;
		margin-bottom: 10px;
	}
	.space {
		margin-left: 11.27em;
	}
	.battery {
		color: red;
		position: relative;
		background-color: #ffb7b7ff;
		line-height: 1.5;
		font-size: 1.3em;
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

	.toggleButton {
		position: relative;
		display: block;
		width: 56px;
		height: 28px;
		border: 1px solid #555555;
		border-radius: 9999px;
		background-color: #dddddd;
		cursor: pointer;
	}

	.toggleButton.is-on {
		background-color: #003c8c;
	}

	.toggleButton::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 2px;
		width: 24px;
		height: 24px;
		border: 1px solid #555555;
		border-radius: 9999px;
		transform: translateY(-50%);
		background-color: #ffffff;
		transition: left 0.2s;
	}

	.toggleButton.is-on::after {
		left: calc(100% - 26px);
	}
  
</style>