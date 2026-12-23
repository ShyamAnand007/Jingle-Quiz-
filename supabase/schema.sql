create table quiz_scores(
 id uuid primary key default gen_random_uuid(),
 username text not null check(char_length(username) between 1 and 20),
 category text not null check(category in('christmas','science','sports','history','movies','general')),
 difficulty text not null check(difficulty in('easy','medium','hard')),
 correct_answers int not null check(correct_answers between 0 and 10),
 score int not null check(score=correct_answers*100),
 time_taken int not null check(time_taken between 0 and 150),
 created_at timestamptz not null default now());
alter table quiz_scores enable row level security;
grant select,insert on quiz_scores to anon;
create policy "read scores" on quiz_scores for select to anon using(true);
create policy "add scores" on quiz_scores for insert to anon with check(true);
